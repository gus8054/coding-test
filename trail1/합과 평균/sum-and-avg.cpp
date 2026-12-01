#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << (a + b) << " ";
    cout << fixed;
    cout.precision(1);
    cout << static_cast<double>(a + b) / 2;
    return 0;
}