#include <bits/stdc++.h>
using namespace std;

int main() {
    int id;
    while(cin >> id){
        if(id == 1) cout << "John\n";
        else if(id == 2) cout << "Tom\n";
        else if(id == 3) cout << "Paul\n";
        else if(id == 4) cout << "Sam\n";
        else {
            cout << "Vacancy";
            break;
        }
    }
    return 0;
}